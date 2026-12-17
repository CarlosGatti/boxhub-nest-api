import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitRole } from './csp-schedule-unit-role.enum';
import { NestedEnumCspScheduleUnitRoleWithAggregatesFilter } from './nested-enum-csp-schedule-unit-role-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspScheduleUnitRoleFilter } from './nested-enum-csp-schedule-unit-role-filter.input';

@InputType()
export class EnumCspScheduleUnitRoleWithAggregatesFilter {

    @Field(() => CspScheduleUnitRole, {nullable:true})
    equals?: keyof typeof CspScheduleUnitRole;

    @Field(() => [CspScheduleUnitRole], {nullable:true})
    in?: Array<keyof typeof CspScheduleUnitRole>;

    @Field(() => [CspScheduleUnitRole], {nullable:true})
    notIn?: Array<keyof typeof CspScheduleUnitRole>;

    @Field(() => NestedEnumCspScheduleUnitRoleWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspScheduleUnitRoleWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspScheduleUnitRoleFilter, {nullable:true})
    _min?: NestedEnumCspScheduleUnitRoleFilter;

    @Field(() => NestedEnumCspScheduleUnitRoleFilter, {nullable:true})
    _max?: NestedEnumCspScheduleUnitRoleFilter;
}
