import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitRole } from './csp-schedule-unit-role.enum';
import { NestedEnumCspScheduleUnitRoleFilter } from './nested-enum-csp-schedule-unit-role-filter.input';

@InputType()
export class EnumCspScheduleUnitRoleFilter {

    @Field(() => CspScheduleUnitRole, {nullable:true})
    equals?: keyof typeof CspScheduleUnitRole;

    @Field(() => [CspScheduleUnitRole], {nullable:true})
    in?: Array<keyof typeof CspScheduleUnitRole>;

    @Field(() => [CspScheduleUnitRole], {nullable:true})
    notIn?: Array<keyof typeof CspScheduleUnitRole>;

    @Field(() => NestedEnumCspScheduleUnitRoleFilter, {nullable:true})
    not?: NestedEnumCspScheduleUnitRoleFilter;
}
