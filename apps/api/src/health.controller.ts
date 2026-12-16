import { Controller, Get } from "@nestjs/common";

@Controller("health")
export class HealthController {
  @Get()
  check() {
    return { service: "playnex-api", status: "ok", stage: "development" };
  }
}
