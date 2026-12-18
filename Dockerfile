FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY ["CMS.Backend/CMS.Backend.csproj", "CMS.Backend/"]
COPY ["CMS.Data/CMS.Data.csproj", "CMS.Data/"]
RUN dotnet restore "CMS.Backend/CMS.Backend.csproj"

COPY ["CMS.Backend/", "CMS.Backend/"]
COPY ["CMS.Data/", "CMS.Data/"]

WORKDIR "/src/CMS.Backend"
RUN dotnet publish "CMS.Backend.csproj" -c Release -o /app/publish /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS final
WORKDIR /app
COPY --from=build /app/publish .

ENV ASPNETCORE_ENVIRONMENT=Production
EXPOSE 8080

ENTRYPOINT ["sh", "-c", "dotnet CMS.Backend.dll --urls http://0.0.0.0:${PORT:-8080}"]
