import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationUpdateWithoutFormDefinitionsInput } from './defined-organization-update-without-form-definitions.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationCreateWithoutFormDefinitionsInput } from './defined-organization-create-without-form-definitions.input';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@InputType()
export class DefinedOrganizationUpsertWithoutFormDefinitionsInput {

    @Field(() => DefinedOrganizationUpdateWithoutFormDefinitionsInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutFormDefinitionsInput)
    update!: DefinedOrganizationUpdateWithoutFormDefinitionsInput;

    @Field(() => DefinedOrganizationCreateWithoutFormDefinitionsInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateWithoutFormDefinitionsInput)
    create!: DefinedOrganizationCreateWithoutFormDefinitionsInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;
}
