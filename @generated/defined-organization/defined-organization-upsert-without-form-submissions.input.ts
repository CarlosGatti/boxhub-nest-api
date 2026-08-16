import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateWithoutFormSubmissionsInput } from './defined-organization-update-without-form-submissions.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutFormSubmissionsInput } from './defined-organization-create-without-form-submissions.input';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@InputType()
export class DefinedOrganizationUpsertWithoutFormSubmissionsInput {

    @Field(() => DefinedOrganizationUpdateWithoutFormSubmissionsInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutFormSubmissionsInput)
    update!: DefinedOrganizationUpdateWithoutFormSubmissionsInput;

    @Field(() => DefinedOrganizationCreateWithoutFormSubmissionsInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutFormSubmissionsInput)
    create!: DefinedOrganizationCreateWithoutFormSubmissionsInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
