import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationCreateInput } from './defined-organization-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneDefinedOrganizationArgs {

    @Field(() => DefinedOrganizationCreateInput, {nullable:false})
    @Type(() => DefinedOrganizationCreateInput)
    data!: DefinedOrganizationCreateInput;
}
