import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutFormSubmissionsInput } from './defined-organization-create-without-form-submissions.input';

@InputType()
export class DefinedOrganizationCreateOrConnectWithoutFormSubmissionsInput {

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:false})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    where!: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationCreateWithoutFormSubmissionsInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutFormSubmissionsInput)
    create!: DefinedOrganizationCreateWithoutFormSubmissionsInput;
}
