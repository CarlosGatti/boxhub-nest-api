import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationRole } from './defined-organization-role.enum';
import { NestedEnumDefinedOrganizationRoleWithAggregatesFilter } from './nested-enum-defined-organization-role-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumDefinedOrganizationRoleFilter } from './nested-enum-defined-organization-role-filter.input';

@InputType()
export class EnumDefinedOrganizationRoleWithAggregatesFilter {

    @Field(() => DefinedOrganizationRole, {nullable:true})
    equals?: keyof typeof DefinedOrganizationRole;

    @Field(() => [DefinedOrganizationRole], {nullable:true})
    in?: Array<keyof typeof DefinedOrganizationRole>;

    @Field(() => [DefinedOrganizationRole], {nullable:true})
    notIn?: Array<keyof typeof DefinedOrganizationRole>;

    @Field(() => NestedEnumDefinedOrganizationRoleWithAggregatesFilter, {nullable:true})
    not?: NestedEnumDefinedOrganizationRoleWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumDefinedOrganizationRoleFilter, {nullable:true})
    _min?: NestedEnumDefinedOrganizationRoleFilter;

    @Field(() => NestedEnumDefinedOrganizationRoleFilter, {nullable:true})
    _max?: NestedEnumDefinedOrganizationRoleFilter;
}
