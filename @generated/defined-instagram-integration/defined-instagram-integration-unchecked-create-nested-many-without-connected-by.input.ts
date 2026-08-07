import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationCreateWithoutConnectedByInput } from './defined-instagram-integration-create-without-connected-by.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationCreateOrConnectWithoutConnectedByInput } from './defined-instagram-integration-create-or-connect-without-connected-by.input';
import { DefinedInstagramIntegrationCreateManyConnectedByInputEnvelope } from './defined-instagram-integration-create-many-connected-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';

@InputType()
export class DefinedInstagramIntegrationUncheckedCreateNestedManyWithoutConnectedByInput {

    @Field(() => [DefinedInstagramIntegrationCreateWithoutConnectedByInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateWithoutConnectedByInput)
    create?: Array<DefinedInstagramIntegrationCreateWithoutConnectedByInput>;

    @Field(() => [DefinedInstagramIntegrationCreateOrConnectWithoutConnectedByInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateOrConnectWithoutConnectedByInput)
    connectOrCreate?: Array<DefinedInstagramIntegrationCreateOrConnectWithoutConnectedByInput>;

    @Field(() => DefinedInstagramIntegrationCreateManyConnectedByInputEnvelope, {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateManyConnectedByInputEnvelope)
    createMany?: DefinedInstagramIntegrationCreateManyConnectedByInputEnvelope;

    @Field(() => [DefinedInstagramIntegrationWhereUniqueInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>>;
}
