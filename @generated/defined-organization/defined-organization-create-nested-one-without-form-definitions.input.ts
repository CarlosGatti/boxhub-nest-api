import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutFormDefinitionsInput } from './defined-organization-create-without-form-definitions.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutFormDefinitionsInput } from './defined-organization-create-or-connect-without-form-definitions.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';

@InputType()
export class DefinedOrganizationCreateNestedOneWithoutFormDefinitionsInput {

    @Field(() => DefinedOrganizationCreateWithoutFormDefinitionsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutFormDefinitionsInput)
    create?: DefinedOrganizationCreateWithoutFormDefinitionsInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutFormDefinitionsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutFormDefinitionsInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutFormDefinitionsInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;
}
