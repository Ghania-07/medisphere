#include <algorithm>
#include <cerrno>
#include <cctype>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <mutex>
#include <sstream>
#include <string>
#include <thread>
#include <vector>

#ifdef _WIN32
#include <winsock2.h>
#include <ws2tcpip.h>
#pragma comment(lib, "ws2_32.lib")
using socket_t = SOCKET;
constexpr socket_t INVALID_SOCKET_VALUE = INVALID_SOCKET;
#else
#include <arpa/inet.h>
#include <netinet/in.h>
#include <signal.h>
#include <sys/socket.h>
#include <unistd.h>
using socket_t = int;
constexpr socket_t INVALID_SOCKET_VALUE = -1;
#endif

namespace {

constexpr const char* kDatabaseFile = "doctors_db.txt";
constexpr std::size_t kDoctorFieldCount = 10;
const std::vector<std::string> kAllowedCities = {
    "Faisalabad", "Islamabad", "Karachi", "Lahore",
    "Multan", "Peshawar", "Rawalpindi"
};
const std::vector<std::string> kAllowedFields = {
    "Cardiology", "Dermatology", "Neurology", "Orthopedics", "Pediatrics",
    "Gynecology & Obstetrics", "Gastroenterology", "ENT Specialist"
};
std::mutex database_mutex;

struct Doctor {
    std::string city;
    std::string field;
    std::string name;
    std::string qualifications;
    std::string experience;
    std::string hospital;
    std::string area;
    std::string timing;
    std::string photo;
    bool top = false;
};

void close_socket(socket_t socket) {
#ifdef _WIN32
    closesocket(socket);
#else
    ::close(socket);
#endif
}

bool initialize_network() {
#ifdef _WIN32
    WSADATA data;
    return WSAStartup(MAKEWORD(2, 2), &data) == 0;
#else
    signal(SIGPIPE, SIG_IGN);
    return true;
#endif
}

void shutdown_network() {
#ifdef _WIN32
    WSACleanup();
#endif
}

std::string trim(const std::string& value) {
    const auto begin = std::find_if_not(value.begin(), value.end(),
        [](unsigned char character) { return std::isspace(character); });
    const auto end = std::find_if_not(value.rbegin(), value.rend(),
        [](unsigned char character) { return std::isspace(character); }).base();
    return begin < end ? std::string(begin, end) : std::string();
}

std::vector<std::string> split_record(const std::string& line) {
    std::vector<std::string> fields;
    std::size_t start = 0;
    while (true) {
        const std::size_t separator = line.find('|', start);
        fields.push_back(line.substr(start,
            separator == std::string::npos ? std::string::npos : separator - start));
        if (separator == std::string::npos) break;
        start = separator + 1;
    }
    return fields;
}

bool load_doctors(std::vector<Doctor>& doctors) {
    std::lock_guard<std::mutex> lock(database_mutex);
    doctors.clear();
    std::ifstream file(kDatabaseFile);
    if (!file) return false;

    std::string line;
    while (std::getline(file, line)) {
        if (trim(line).empty()) continue;
        const auto fields = split_record(line);
        if (fields.size() != kDoctorFieldCount) continue;
        doctors.push_back({fields[0], fields[1], fields[2], fields[3], fields[4],
                           fields[5], fields[6], fields[7], fields[8],
                           fields[9] == "true"});
    }
    return true;
}

bool write_doctors(const std::vector<Doctor>& doctors) {
    std::lock_guard<std::mutex> lock(database_mutex);
    std::ofstream file(kDatabaseFile, std::ios::trunc);
    if (!file) return false;
    for (const auto& doctor : doctors) {
        file << doctor.city << '|'
             << doctor.field << '|'
             << doctor.name << '|'
             << doctor.qualifications << '|'
             << doctor.experience << '|'
             << doctor.hospital << '|'
             << doctor.area << '|'
             << doctor.timing << '|'
             << doctor.photo << '|'
             << (doctor.top ? "true" : "false") << '\n';
    }
    return file.good();
}

bool valid_doctor(const Doctor& doctor) {
    return std::find(kAllowedCities.begin(), kAllowedCities.end(), doctor.city)
               != kAllowedCities.end() &&
           std::find(kAllowedFields.begin(), kAllowedFields.end(), doctor.field)
               != kAllowedFields.end() &&
           !doctor.name.empty() &&
           !doctor.qualifications.empty() && !doctor.experience.empty() &&
           !doctor.hospital.empty() && !doctor.area.empty() &&
           !doctor.timing.empty() && !doctor.photo.empty();
}

std::string json_escape(const std::string& value) {
    std::ostringstream escaped;
    for (unsigned char character : value) {
        switch (character) {
            case '"': escaped << "\\\""; break;
            case '\\': escaped << "\\\\"; break;
            case '\b': escaped << "\\b"; break;
            case '\f': escaped << "\\f"; break;
            case '\n': escaped << "\\n"; break;
            case '\r': escaped << "\\r"; break;
            case '\t': escaped << "\\t"; break;
            default:
                if (character < 0x20) {
                    escaped << "\\u00";
                    const char digits[] = "0123456789abcdef";
                    escaped << digits[(character >> 4) & 0x0f]
                            << digits[character & 0x0f];
                } else {
                    escaped << character;
                }
        }
    }
    return escaped.str();
}

std::string json_string(const std::string& value) {
    return "\"" + json_escape(value) + "\"";
}

std::string doctors_json(const std::vector<Doctor>& doctors) {
    std::ostringstream json;
    json << "[";
    for (std::size_t index = 0; index < doctors.size(); ++index) {
        if (index) json << ",";
        const auto& doctor = doctors[index];
        json << "{\"id\":" << (index + 1)
             << ",\"city\":" << json_string(doctor.city)
             << ",\"field\":" << json_string(doctor.field)
             << ",\"name\":" << json_string(doctor.name)
             << ",\"qualifications\":" << json_string(doctor.qualifications)
             << ",\"experience\":" << doctor.experience
             << ",\"hospital\":" << json_string(doctor.hospital)
             << ",\"area\":" << json_string(doctor.area)
             << ",\"timing\":" << json_string(doctor.timing)
             << ",\"photo\":" << json_string(doctor.photo)
             << ",\"top\":" << (doctor.top ? "true" : "false") << "}";
    }
    json << "]";
    return json.str();
}

std::string json_unescape(const std::string& value) {
    std::string decoded;
    for (std::size_t index = 0; index < value.size(); ++index) {
        if (value[index] != '\\' || index + 1 >= value.size()) {
            decoded += value[index];
            continue;
        }
        ++index;
        switch (value[index]) {
            case '"': decoded += '"'; break;
            case '\\': decoded += '\\'; break;
            case '/': decoded += '/'; break;
            case 'b': decoded += '\b'; break;
            case 'f': decoded += '\f'; break;
            case 'n': decoded += '\n'; break;
            case 'r': decoded += '\r'; break;
            case 't': decoded += '\t'; break;
            default: decoded += value[index]; break;
        }
    }
    return decoded;
}

std::string json_value(const std::string& body, const std::string& key) {
    const std::string marker = "\"" + key + "\"";
    std::size_t position = body.find(marker);
    if (position == std::string::npos) return "";
    position = body.find(':', position + marker.size());
    if (position == std::string::npos) return "";
    position = body.find_first_not_of(" \t\r\n", position + 1);
    if (position == std::string::npos) return "";
    if (body[position] != '"') {
        const std::size_t end = body.find_first_of(",}", position);
        return trim(body.substr(position, end == std::string::npos
                                         ? std::string::npos : end - position));
    }
    const std::size_t start = position + 1;
    position = start;
    while (position < body.size()) {
        if (body[position] == '"' && (position == start || body[position - 1] != '\\')) break;
        ++position;
    }
    if (position >= body.size()) return "";
    return json_unescape(body.substr(start, position - start));
}

bool json_bool(const std::string& body, const std::string& key) {
    return json_value(body, key) == "true";
}

Doctor doctor_from_json(const std::string& body) {
    return {
        trim(json_value(body, "city")),
        trim(json_value(body, "field")),
        trim(json_value(body, "name")),
        trim(json_value(body, "qualifications")),
        trim(json_value(body, "experience")),
        trim(json_value(body, "hospital")),
        trim(json_value(body, "area")),
        trim(json_value(body, "timing")),
        trim(json_value(body, "photo")),
        json_bool(body, "top")
    };
}

bool read_file(const std::string& path, std::string& contents) {
    std::ifstream file(path, std::ios::binary);
    if (!file) return false;
    std::ostringstream buffer;
    buffer << file.rdbuf();
    contents = buffer.str();
    return true;
}

std::string content_type(const std::string& path) {
    if (path == "/style.css") return "text/css; charset=utf-8";
    if (path == "/script.js") return "application/javascript; charset=utf-8";
    return "text/html; charset=utf-8";
}

std::string http_response(int status, const std::string& status_text,
                          const std::string& content_type_value,
                          const std::string& body,
                          const std::string& extra_headers = "") {
    std::ostringstream response;
    response << "HTTP/1.1 " << status << ' ' << status_text << "\r\n"
             << "Content-Type: " << content_type_value << "\r\n"
             << "Content-Length: " << body.size() << "\r\n"
             << "Connection: close\r\n"
             << "Access-Control-Allow-Origin: *\r\n"
             << "Access-Control-Allow-Headers: Content-Type\r\n"
             << "Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS\r\n"
             << "X-Content-Type-Options: nosniff\r\n"
             << extra_headers << "\r\n" << body;
    return response.str();
}

bool send_all(socket_t socket, const std::string& data) {
    std::size_t sent = 0;
    while (sent < data.size()) {
#ifdef _WIN32
        const int result = send(socket, data.data() + sent,
                                static_cast<int>(data.size() - sent), 0);
#else
        const ssize_t result = send(socket, data.data() + sent, data.size() - sent, 0);
#endif
        if (result <= 0) return false;
        sent += static_cast<std::size_t>(result);
    }
    return true;
}

std::size_t api_id(const std::string& target) {
    const std::string prefix = "/api/doctors/";
    if (target.rfind(prefix, 0) != 0) return 0;
    try {
        const std::size_t id = std::stoull(target.substr(prefix.size()));
        return id;
    } catch (...) {
        return 0;
    }
}

std::string api_error(const std::string& message) {
    return "{\"error\":" + json_string(message) + "}";
}

void handle_client(socket_t client_socket) {
    std::string request;
    char buffer[4096];
    while (request.find("\r\n\r\n") == std::string::npos && request.size() < 65536) {
#ifdef _WIN32
        const int received = recv(client_socket, buffer, sizeof(buffer), 0);
#else
        const ssize_t received = recv(client_socket, buffer, sizeof(buffer), 0);
#endif
        if (received <= 0) {
            close_socket(client_socket);
            return;
        }
        request.append(buffer, static_cast<std::size_t>(received));
    }

    const std::size_t header_end = request.find("\r\n\r\n");
    const std::size_t first_line_end = request.find("\r\n");
    if (header_end == std::string::npos || first_line_end == std::string::npos) {
        close_socket(client_socket);
        return;
    }

    std::istringstream line_stream(request.substr(0, first_line_end));
    std::string method, target;
    line_stream >> method >> target;

    std::size_t content_length = 0;
    std::string headers = request.substr(0, header_end);
    std::transform(headers.begin(), headers.end(), headers.begin(),
                   [](unsigned char character) {
                       return static_cast<char>(std::tolower(character));
                   });
    const std::size_t length_position = headers.find("content-length:");
    if (length_position != std::string::npos) {
        const std::size_t value_start = headers.find_first_of("0123456789", length_position);
        if (value_start != std::string::npos) {
            try {
                content_length = static_cast<std::size_t>(
                    std::stoull(headers.substr(value_start)));
            } catch (...) {
                content_length = 0;
            }
        }
    }

    while (request.size() < header_end + 4 + content_length) {
#ifdef _WIN32
        const int received = recv(client_socket, buffer, sizeof(buffer), 0);
#else
        const ssize_t received = recv(client_socket, buffer, sizeof(buffer), 0);
#endif
        if (received <= 0) break;
        request.append(buffer, static_cast<std::size_t>(received));
    }

    const std::string body = request.substr(header_end + 4,
        std::min(content_length, request.size() - header_end - 4));
    std::string response;

    if (method == "OPTIONS") {
        response = http_response(204, "No Content", "text/plain", "");
    } else if (method == "GET" && target == "/api/doctors") {
        std::vector<Doctor> doctors;
        if (!load_doctors(doctors)) {
            response = http_response(500, "Internal Server Error",
                                     "application/json", api_error("Could not read database."));
        } else {
            response = http_response(200, "OK", "application/json", doctors_json(doctors));
        }
    } else if (method == "POST" && target == "/api/doctors") {
        Doctor doctor = doctor_from_json(body);
        std::vector<Doctor> doctors;
        if (!valid_doctor(doctor)) {
            response = http_response(400, "Bad Request", "application/json",
                                     api_error("All doctor fields are required."));
        } else if (!load_doctors(doctors)) {
            response = http_response(500, "Internal Server Error",
                                     "application/json", api_error("Could not read database."));
        } else {
            doctors.push_back(doctor);
            if (!write_doctors(doctors)) {
                response = http_response(500, "Internal Server Error",
                                         "application/json", api_error("Could not save doctor."));
            } else {
                response = http_response(201, "Created", "application/json",
                                         "{\"id\":" + std::to_string(doctors.size()) + "}");
            }
        }
    } else if ((method == "PUT" || method == "DELETE") && target.rfind("/api/doctors/", 0) == 0) {
        const std::size_t id = api_id(target);
        std::vector<Doctor> doctors;
        if (id == 0 || !load_doctors(doctors) || id > doctors.size()) {
            response = http_response(404, "Not Found", "application/json",
                                     api_error("Doctor not found."));
        } else if (method == "DELETE") {
            doctors.erase(doctors.begin() + static_cast<std::ptrdiff_t>(id - 1));
            if (!write_doctors(doctors)) {
                response = http_response(500, "Internal Server Error",
                                         "application/json", api_error("Could not delete doctor."));
            } else {
                response = http_response(200, "OK", "application/json",
                                         "{\"deleted\":" + std::to_string(id) + "}");
            }
        } else {
            Doctor doctor = doctor_from_json(body);
            if (!valid_doctor(doctor)) {
                response = http_response(400, "Bad Request", "application/json",
                                         api_error("All doctor fields are required."));
            } else {
                doctors[id - 1] = doctor;
                if (!write_doctors(doctors)) {
                    response = http_response(500, "Internal Server Error",
                                             "application/json", api_error("Could not update doctor."));
                } else {
                    response = http_response(200, "OK", "application/json",
                                             "{\"updated\":" + std::to_string(id) + "}");
                }
            }
        }
    } else if (method == "GET" &&
               (target == "/" || target == "/index.html" ||
                target == "/style.css" || target == "/script.js")) {
        const std::string path = target == "/" ? "index.html" : target.substr(1);
        std::string file_contents;
        if (!read_file(path, file_contents)) {
            response = http_response(404, "Not Found", "text/plain", "Not Found");
        } else {
            response = http_response(200, "OK", content_type(target), file_contents);
        }
    } else {
        response = http_response(404, "Not Found", "text/plain", "Not Found");
    }

    send_all(client_socket, response);
    close_socket(client_socket);
}

int port_from_environment() {
    const char* port_value = std::getenv("PORT");
    if (!port_value || !*port_value) return 8080;
    try {
        const int port = std::stoi(port_value);
        if (port > 0 && port <= 65535) return port;
    } catch (...) {
    }
    return 8080;
}

} // namespace

int main() {
    if (!initialize_network()) {
        std::cerr << "Could not initialize networking.\n";
        return 1;
    }

    socket_t server_socket = socket(AF_INET, SOCK_STREAM, IPPROTO_TCP);
    if (server_socket == INVALID_SOCKET_VALUE) {
        std::cerr << "Could not create server socket.\n";
        shutdown_network();
        return 1;
    }

    int reuse = 1;
    setsockopt(server_socket, SOL_SOCKET, SO_REUSEADDR,
               reinterpret_cast<const char*>(&reuse), sizeof(reuse));

    const int port = port_from_environment();
    sockaddr_in address{};
    address.sin_family = AF_INET;
    address.sin_addr.s_addr = htonl(INADDR_ANY);
    address.sin_port = htons(static_cast<unsigned short>(port));
    if (bind(server_socket, reinterpret_cast<sockaddr*>(&address), sizeof(address)) != 0 ||
        listen(server_socket, SOMAXCONN) != 0) {
        std::cerr << "Could not bind or listen on port " << port << ".\n";
        close_socket(server_socket);
        shutdown_network();
        return 1;
    }

    std::cout << "Medisphere listening on http://localhost:" << port
              << " (database: doctors_db.txt)\n" << std::flush;
    while (true) {
        socket_t client_socket = accept(server_socket, nullptr, nullptr);
        if (client_socket == INVALID_SOCKET_VALUE) continue;
        std::thread(handle_client, client_socket).detach();
    }
}
