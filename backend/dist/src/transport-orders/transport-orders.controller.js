"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransportOrdersController = void 0;
const common_1 = require("@nestjs/common");
const transport_orders_service_1 = require("./transport-orders.service");
const create_transport_order_dto_1 = require("./dto/create-transport-order.dto");
const update_transport_order_dto_1 = require("./dto/update-transport-order.dto");
let TransportOrdersController = class TransportOrdersController {
    transportOrdersService;
    constructor(transportOrdersService) {
        this.transportOrdersService = transportOrdersService;
    }
    create(createTransportOrderDto) {
        return this.transportOrdersService.create(createTransportOrderDto);
    }
    findAll() {
        return this.transportOrdersService.findAll();
    }
    findOne(id) {
        return this.transportOrdersService.findOne(+id);
    }
    update(id, updateTransportOrderDto) {
        return this.transportOrdersService.update(+id, updateTransportOrderDto);
    }
    remove(id) {
        return this.transportOrdersService.remove(+id);
    }
};
exports.TransportOrdersController = TransportOrdersController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_transport_order_dto_1.CreateTransportOrderDto]),
    __metadata("design:returntype", void 0)
], TransportOrdersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TransportOrdersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TransportOrdersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_transport_order_dto_1.UpdateTransportOrderDto]),
    __metadata("design:returntype", void 0)
], TransportOrdersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TransportOrdersController.prototype, "remove", null);
exports.TransportOrdersController = TransportOrdersController = __decorate([
    (0, common_1.Controller)('transport-orders'),
    __metadata("design:paramtypes", [transport_orders_service_1.TransportOrdersService])
], TransportOrdersController);
//# sourceMappingURL=transport-orders.controller.js.map