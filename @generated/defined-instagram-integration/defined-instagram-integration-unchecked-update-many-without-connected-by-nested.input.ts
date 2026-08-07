import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationCreateWithoutConnectedByInput } from './defined-instagram-integration-create-without-connected-by.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationCreateOrConnectWithoutConnectedByInput } from './defined-instagram-integration-create-or-connect-without-connected-by.input';
import { DefinedInstagramIntegrationUpsertWithWhereUniqueWithoutConnectedByInput } from './defined-instagram-integration-upsert-with-where-unique-without-connected-by.input';
import { DefinedInstagramIntegrationCreateManyConnectedByInputEnvelope } from './defined-instagram-integration-create-many-connected-by-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedInstagramIntegrationWhereUniqueInput } from './defined-instagram-integration-where-unique.input';
import { DefinedInstagramIntegrationUpdateWithWhereUniqueWithoutConnectedByInput } from './defined-instagram-integration-update-with-where-unique-without-connected-by.input';
import { DefinedInstagramIntegrationUpdateManyWithWhereWithoutConnectedByInput } from './defined-instagram-integration-update-many-with-where-without-connected-by.input';
import { DefinedInstagramIntegrationScalarWhereInput } from './defined-instagram-integration-scalar-where.input';

@InputType()
export class DefinedInstagramIntegrationUncheckedUpdateManyWithoutConnectedByNestedInput {

    @Field(() => [DefinedInstagramIntegrationCreateWithoutConnectedByInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateWithoutConnectedByInput)
    create?: Array<DefinedInstagramIntegrationCreateWithoutConnectedByInput>;

    @Field(() => [DefinedInstagramIntegrationCreateOrConnectWithoutConnectedByInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateOrConnectWithoutConnectedByInput)
    connectOrCreate?: Array<DefinedInstagramIntegrationCreateOrConnectWithoutConnectedByInput>;

    @Field(() => [DefinedInstagramIntegrationUpsertWithWhereUniqueWithoutConnectedByInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationUpsertWithWhereUniqueWithoutConnectedByInput)
    upsert?: Array<DefinedInstagramIntegrationUpsertWithWhereUniqueWithoutConnectedByInput>;

    @Field(() => DefinedInstagramIntegrationCreateManyConnectedByInputEnvelope, {nullable:true})
    @Type(() => DefinedInstagramIntegrationCreateManyConnectedByInputEnvelope)
    createMany?: DefinedInstagramIntegrationCreateManyConnectedByInputEnvelope;

    @Field(() => [DefinedInstagramIntegrationWhereUniqueInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>>;

    @Field(() => [DefinedInstagramIntegrationWhereUniqueInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>>;

    @Field(() => [DefinedInstagramIntegrationWhereUniqueInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>>;

    @Field(() => [DefinedInstagramIntegrationWhereUniqueInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedInstagramIntegrationWhereUniqueInput, 'id' | 'organizationId'>>;

    @Field(() => [DefinedInstagramIntegrationUpdateWithWhereUniqueWithoutConnectedByInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationUpdateWithWhereUniqueWithoutConnectedByInput)
    update?: Array<DefinedInstagramIntegrationUpdateWithWhereUniqueWithoutConnectedByInput>;

    @Field(() => [DefinedInstagramIntegrationUpdateManyWithWhereWithoutConnectedByInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationUpdateManyWithWhereWithoutConnectedByInput)
    updateMany?: Array<DefinedInstagramIntegrationUpdateManyWithWhereWithoutConnectedByInput>;

    @Field(() => [DefinedInstagramIntegrationScalarWhereInput], {nullable:true})
    @Type(() => DefinedInstagramIntegrationScalarWhereInput)
    deleteMany?: Array<DefinedInstagramIntegrationScalarWhereInput>;
}
