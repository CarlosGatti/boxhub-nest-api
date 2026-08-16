import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutFormSubmissionsInput } from './defined-organization-create-without-form-submissions.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutFormSubmissionsInput } from './defined-organization-create-or-connect-without-form-submissions.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';

@InputType()
export class DefinedOrganizationCreateNestedOneWithoutFormSubmissionsInput {

    @Field(() => DefinedOrganizationCreateWithoutFormSubmissionsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutFormSubmissionsInput)
    create?: DefinedOrganizationCreateWithoutFormSubmissionsInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutFormSubmissionsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutFormSubmissionsInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutFormSubmissionsInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;
}
