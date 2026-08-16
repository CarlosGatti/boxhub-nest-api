import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionCreateManyInput } from './defined-organization-form-definition-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyDefinedOrganizationFormDefinitionArgs {

    @Field(() => [DefinedOrganizationFormDefinitionCreateManyInput], {nullable:false})
    @Type(() => DefinedOrganizationFormDefinitionCreateManyInput)
    data!: Array<DefinedOrganizationFormDefinitionCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
