"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceOrdersService = void 0;
const common_1 = require("@nestjs/common");
let ServiceOrdersService = class ServiceOrdersService {
    create(createServiceOrderDto) {
        return 'This action adds a new serviceOrder';
    }
    findAll() {
        return `This action returns all serviceOrders`;
    }
    findOne(id) {
        return `This action returns a #${id} serviceOrder`;
    }
    update(id, updateServiceOrderDto) {
        return `This action updates a #${id} serviceOrder`;
    }
    remove(id) {
        return `This action removes a #${id} serviceOrder`;
    }
};
exports.ServiceOrdersService = ServiceOrdersService;
exports.ServiceOrdersService = ServiceOrdersService = __decorate([
    (0, common_1.Injectable)()
], ServiceOrdersService);
//# sourceMappingURL=service-orders.service.js.map