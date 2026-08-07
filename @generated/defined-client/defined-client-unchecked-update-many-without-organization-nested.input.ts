import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedClientCreateWithoutOrganizationInput } from './defined-client-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedClientCreateOrConnectWithoutOrganizationInput } from './defined-client-create-or-connect-without-organization.input';
import { DefinedClientUpsertWithWhereUniqueWithoutOrganizationInput } from './defined-client-upsert-with-where-unique-without-organization.input';
import { DefinedClientCreateManyOrganizationInputEnvelope } from './defined-client-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedClientWhereUniqueInput } from './defined-client-where-unique.input';
import { DefinedClientUpdateWithWhereUniqueWithoutOrganizationInput } from './defined-client-update-with-where-unique-without-organization.input';
import { DefinedClientUpdateManyWithWhereWithoutOrganizationInput } from './defined-client-update-many-with-where-without-organization.input';
import { DefinedClientScalarWhereInput } from './defined-client-scalar-where.input';

@InputType()
export class DefinedClientUncheckedUpdateManyWithoutOrganizationNestedInput {

    @Field(() => [DefinedClientCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedClientCreateWithoutOrganizationInput)
    create?: Array<DefinedClientCreateWithoutOrganizationInput>;

    @Field(() => [DefinedClientCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedClientCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedClientCreateOrConnectWithoutOrganizationInput>;

    @Field(() => [DefinedClientUpsertWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedClientUpsertWithWhereUniqueWithoutOrganizationInput)
    upsert?: Array<DefinedClientUpsertWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => DefinedClientCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedClientCreateManyOrganizationInputEnvelope)
    createMany?: DefinedClientCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedClientWhereUniqueInput], {nullable:true})
    @Type(() => DefinedClientWhereUniqueInput)
    set?: Array<Prisma.AtLeast<DefinedClientWhereUniqueInput, 'id'>>;

    @Field(() => [DefinedClientWhereUniqueInput], {nullable:true})
    @Type(() => DefinedClientWhereUniqueInput)
    disconnect?: Array<Prisma.AtLeast<DefinedClientWhereUniqueInput, 'id'>>;

    @Field(() => [DefinedClientWhereUniqueInput], {nullable:true})
    @Type(() => DefinedClientWhereUniqueInput)
    delete?: Array<Prisma.AtLeast<DefinedClientWhereUniqueInput, 'id'>>;

    @Field(() => [DefinedClientWhereUniqueInput], {nullable:true})
    @Type(() => DefinedClientWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedClientWhereUniqueInput, 'id'>>;

    @Field(() => [DefinedClientUpdateWithWhereUniqueWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedClientUpdateWithWhereUniqueWithoutOrganizationInput)
    update?: Array<DefinedClientUpdateWithWhereUniqueWithoutOrganizationInput>;

    @Field(() => [DefinedClientUpdateManyWithWhereWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedClientUpdateManyWithWhereWithoutOrganizationInput)
    updateMany?: Array<DefinedClientUpdateManyWithWhereWithoutOrganizationInput>;

    @Field(() => [DefinedClientScalarWhereInput], {nullable:true})
    @Type(() => DefinedClientScalarWhereInput)
    deleteMany?: Array<DefinedClientScalarWhereInput>;
}
