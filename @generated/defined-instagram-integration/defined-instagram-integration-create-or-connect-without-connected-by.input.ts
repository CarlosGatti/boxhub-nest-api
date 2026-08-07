import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationCreateWithoutConnectedByInput } from './defined-instagram-integration-create-without-connected-by.input';

@InputType()
export class DefinedInstagramIntegrationCreateOrConnectWithoutConnectedByInput {

    @Field(() => DefinedInstagramIntegrationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>;

    @Field(() => DefinedInstagramIntegrationCreateWithoutConnectedByInput, {nullable:false})
    @Type(() => DefinedInstagramIntegrationCreateWithoutConnectedByInput)
    create!: DefinedInstagramIntegrationCreateWithoutConnectedByInput;
}
