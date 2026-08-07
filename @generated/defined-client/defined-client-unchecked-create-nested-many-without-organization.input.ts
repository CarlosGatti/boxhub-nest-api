import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedClientCreateWithoutOrganizationInput } from './defined-client-create-without-organization.input';
import { Type } from 'class-transformer';
import { DefinedClientCreateOrConnectWithoutOrganizationInput } from './defined-client-create-or-connect-without-organization.input';
import { DefinedClientCreateManyOrganizationInputEnvelope } from './defined-client-create-many-organization-input-envelope.input';
import { Prisma } from '@prisma/client';
import { DefinedClientWhereUniqueInput } from './defined-client-where-unique.input';

@InputType()
export class DefinedClientUncheckedCreateNestedManyWithoutOrganizationInput {

    @Field(() => [DefinedClientCreateWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedClientCreateWithoutOrganizationInput)
    create?: Array<DefinedClientCreateWithoutOrganizationInput>;

    @Field(() => [DefinedClientCreateOrConnectWithoutOrganizationInput], {nullable:true})
    @Type(() => DefinedClientCreateOrConnectWithoutOrganizationInput)
    connectOrCreate?: Array<DefinedClientCreateOrConnectWithoutOrganizationInput>;

    @Field(() => DefinedClientCreateManyOrganizationInputEnvelope, {nullable:true})
    @Type(() => DefinedClientCreateManyOrganizationInputEnvelope)
    createMany?: DefinedClientCreateManyOrganizationInputEnvelope;

    @Field(() => [DefinedClientWhereUniqueInput], {nullable:true})
    @Type(() => DefinedClientWhereUniqueInput)
    connect?: Array<Prisma.AtLeast<DefinedClientWhereUniqueInput, 'id'>>;
}
