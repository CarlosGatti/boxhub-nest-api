import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationWhereInput } from './defined-organization-where.input';

@InputType()
export class DefinedOrganizationRelationFilter {

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    is?: DefinedOrganizationWhereInput;

    @Field(() => DefinedOrganizationWhereInput, {nullable:true})
    isNot?: DefinedOrganizationWhereInput;
}
