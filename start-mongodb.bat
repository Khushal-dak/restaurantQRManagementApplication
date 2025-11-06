@echo off
echo Starting MongoDB with Docker...
docker-compose up -d mongodb
echo MongoDB started on port 27017
echo.
echo To stop MongoDB: docker-compose down
echo To view logs: docker-compose logs mongodb
pause