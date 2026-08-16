import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationCreateWithoutFormSubmissionsInput } from './defined-organization-create-without-form-submissions.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateOrConnectWithoutFormSubmissionsInput } from './defined-organization-create-or-connect-without-form-submissions.input';
import { DefinedOrganizationUpsertWithoutFormSubmissionsInput } from './defined-organization-upsert-without-form-submissions.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationWhereUniqueInput } from './defined-organization-where-unique.input';
import { DefinedOrganizationUpdateToOneWithWhereWithoutFormSubmissionsInput } from './defined-organization-update-to-one-with-where-without-form-submissions.input';

@InputType()
export class DefinedOrganizationUpdateOneRequiredWithoutFormSubmissionsNestedInput {

    @Field(() => DefinedOrganizationCreateWithoutFormSubmissionsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateWithoutFormSubmissionsInput)
    create?: DefinedOrganizationCreateWithoutFormSubmissionsInput;

    @Field(() => DefinedOrganizationCreateOrConnectWithoutFormSubmissionsInput, {nullable:true})
    @Type(() => DefinedOrganizationCreateOrConnectWithoutFormSubmissionsInput)
    connectOrCreate?: DefinedOrganizationCreateOrConnectWithoutFormSubmissionsInput;

    @Field(() => DefinedOrganizationUpsertWithoutFormSubmissionsInput, {nullable:true})
    @Type(() => DefinedOrganizationUpsertWithoutFormSubmissionsInput)
    upsert?: DefinedOrganizationUpsertWithoutFormSubmissionsInput;

    @Field(() => DefinedOrganizationWhereUniqueInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereUniqueInput)
    connect?: Prisma.AtLeast<DefinedOrganizationWhereUniqueInput, 'id' | 'slug'>;

    @Field(() => DefinedOrganizationUpdateToOneWithWhereWithoutFormSubmissionsInput, {nullable:true})
    @Type(() => DefinedOrganizationUpdateToOneWithWhereWithoutFormSubmissionsInput)
    update?: DefinedOrganizationUpdateToOneWithWhereWithoutFormSubmissionsInput;
}
