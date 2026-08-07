import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationRole } from './defined-organization-role.enum';

@InputType()
export class NestedEnumDefinedOrganizationRoleFilter {

    @Field(() => DefinedOrganizationRole, {nullable:true})
    equals?: keyof typeof DefinedOrganizationRole;

    @Field(() => [DefinedOrganizationRole], {nullable:true})
    in?: Array<keyof typeof DefinedOrganizationRole>;

    @Field(() => [DefinedOrganizationRole], {nullable:true})
    notIn?: Array<keyof typeof DefinedOrganizationRole>;

    @Field(() => NestedEnumDefinedOrganizationRoleFilter, {nullable:true})
    not?: NestedEnumDefinedOrganizationRoleFilter;
}
