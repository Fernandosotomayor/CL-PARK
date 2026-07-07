"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateServiceOrderDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_service_order_dto_1 = require("./create-service-order.dto");
class UpdateServiceOrderDto extends (0, swagger_1.PartialType)(create_service_order_dto_1.CreateServiceOrderDto) {
}
exports.UpdateServiceOrderDto = UpdateServiceOrderDto;
//# sourceMappingURL=update-service-order.dto.js.map