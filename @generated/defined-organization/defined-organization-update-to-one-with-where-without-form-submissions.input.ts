import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationUpdateWithoutFormSubmissionsInput } from './defined-organization-update-without-form-submissions.input';

@InputType()
export class DefinedOrganizationUpdateToOneWithWhereWithoutFormSubmissionsInput {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => DefinedOrganizationUpdateWithoutFormSubmissionsInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutFormSubmissionsInput)
    data!: DefinedOrganizationUpdateWithoutFormSubmissionsInput;
}
