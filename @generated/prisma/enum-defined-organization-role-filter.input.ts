import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationRole } from './defined-organization-role.enum';
import { NestedEnumDefinedOrganizationRoleFilter } from './nested-enum-defined-organization-role-filter.input';

@InputType()
export class EnumDefinedOrganizationRoleFilter {

    @Field(() => DefinedOrganizationRole, {nullable:true})
    equals?: keyof typeof DefinedOrganizationRole;

    @Field(() => [DefinedOrganizationRole], {nullable:true})
    in?: Array<keyof typeof DefinedOrganizationRole>;

    @Field(() => [DefinedOrganizationRole], {nullable:true})
    notIn?: Array<keyof typeof DefinedOrganizationRole>;

    @Field(() => NestedEnumDefinedOrganizationRoleFilter, {nullable:true})
    not?: NestedEnumDefinedOrganizationRoleFilter;
}
