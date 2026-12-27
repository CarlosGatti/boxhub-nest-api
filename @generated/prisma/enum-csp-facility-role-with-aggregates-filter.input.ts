import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityRole } from './csp-facility-role.enum';
import { NestedEnumCspFacilityRoleWithAggregatesFilter } from './nested-enum-csp-facility-role-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspFacilityRoleFilter } from './nested-enum-csp-facility-role-filter.input';

@InputType()
export class EnumCspFacilityRoleWithAggregatesFilter {

    @Field(() => CspFacilityRole, {nullable:true})
    equals?: keyof typeof CspFacilityRole;

    @Field(() => [CspFacilityRole], {nullable:true})
    in?: Array<keyof typeof CspFacilityRole>;

    @Field(() => [CspFacilityRole], {nullable:true})
    notIn?: Array<keyof typeof CspFacilityRole>;

    @Field(() => NestedEnumCspFacilityRoleWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspFacilityRoleWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspFacilityRoleFilter, {nullable:true})
    _min?: NestedEnumCspFacilityRoleFilter;

    @Field(() => NestedEnumCspFacilityRoleFilter, {nullable:true})
    _max?: NestedEnumCspFacilityRoleFilter;
}
