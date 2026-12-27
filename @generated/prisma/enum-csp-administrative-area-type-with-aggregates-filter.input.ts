import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAdministrativeAreaType } from './csp-administrative-area-type.enum';
import { NestedEnumCspAdministrativeAreaTypeWithAggregatesFilter } from './nested-enum-csp-administrative-area-type-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspAdministrativeAreaTypeFilter } from './nested-enum-csp-administrative-area-type-filter.input';

@InputType()
export class EnumCspAdministrativeAreaTypeWithAggregatesFilter {

    @Field(() => CspAdministrativeAreaType, {nullable:true})
    equals?: keyof typeof CspAdministrativeAreaType;

    @Field(() => [CspAdministrativeAreaType], {nullable:true})
    in?: Array<keyof typeof CspAdministrativeAreaType>;

    @Field(() => [CspAdministrativeAreaType], {nullable:true})
    notIn?: Array<keyof typeof CspAdministrativeAreaType>;

    @Field(() => NestedEnumCspAdministrativeAreaTypeWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspAdministrativeAreaTypeWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspAdministrativeAreaTypeFilter, {nullable:true})
    _min?: NestedEnumCspAdministrativeAreaTypeFilter;

    @Field(() => NestedEnumCspAdministrativeAreaTypeFilter, {nullable:true})
    _max?: NestedEnumCspAdministrativeAreaTypeFilter;
}
