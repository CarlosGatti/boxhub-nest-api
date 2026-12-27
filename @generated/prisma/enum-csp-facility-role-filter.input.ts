import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspFacilityRole } from './csp-facility-role.enum';
import { NestedEnumCspFacilityRoleFilter } from './nested-enum-csp-facility-role-filter.input';

@InputType()
export class EnumCspFacilityRoleFilter {

    @Field(() => CspFacilityRole, {nullable:true})
    equals?: keyof typeof CspFacilityRole;

    @Field(() => [CspFacilityRole], {nullable:true})
    in?: Array<keyof typeof CspFacilityRole>;

    @Field(() => [CspFacilityRole], {nullable:true})
    notIn?: Array<keyof typeof CspFacilityRole>;

    @Field(() => NestedEnumCspFacilityRoleFilter, {nullable:true})
    not?: NestedEnumCspFacilityRoleFilter;
}
