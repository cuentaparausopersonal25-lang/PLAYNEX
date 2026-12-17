import { Controller, Get } from "@nestjs/common";

@Controller("catalog")
export class CatalogController {
  @Get("status")
  status() {
    return {
      service: "playnex-catalog",
      status: "not_configured",
      expectedPlatforms: ["pc", "console"],
      targetEntries: 100,
      publishedEntries: 0,
      note: "No game entries are published until their official details and destinations are verified.",
    };
  }

  @Get("games")
  games() {
    return {
      items: [],
      total: 0,
      status: "catalogue_under_construction",
      message: "The catalogue is empty until verified official game data is added.",
    };
  }
}
