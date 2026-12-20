FROM gcc:latest

WORKDIR /app

COPY medisphere.cpp .

RUN g++ -O2 medisphere.cpp -o medisphere -pthread

EXPOSE 8080

CMD ["./medisphere"]
