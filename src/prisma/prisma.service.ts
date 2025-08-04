import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super({
      log: ['warn', 'error']
    })
  }

  onModuleInit() { // chamado quando o módulo que usar o PrismaService for instanciado
    return this.$connect()
  }

  onModuleDestroy() { // chamado quando o módulo que usar o PrismaService for destruído
    return this.$disconnect()
  }
}
