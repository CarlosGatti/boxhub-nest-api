import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationUpdateWithoutFormDefinitionsInput } from './defined-organization-update-without-form-definitions.input';

@InputType()
export class DefinedOrganizationUpdateToOneWithWhereWithoutFormDefinitionsInput {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationWhereInput)
    where?: DefinedOrganizationWhereInput;

    @Field(() => DefinedOrganizationUpdateWithoutFormDefinitionsInput, {nullable:false})
    @Type(() => DefinedOrganizationUpdateWithoutFormDefinitionsInput)
    data!: DefinedOrganizationUpdateWithoutFormDefinitionsInput;
}
