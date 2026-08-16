import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutFormDefinitionsInput } from './defined-organization-create-without-form-definitions.input';

@InputType()
export class DefinedOrganizationCreateOrConnectWithoutFormDefinitionsInput {

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationCreateWithoutFormDefinitionsInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutFormDefinitionsInput)
    create!: DefinedOrganizationCreateWithoutFormDefinitionsInput;
}
