import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspInmateTemporaryStatusKind } from './csp-inmate-temporary-status-kind.enum';
import { NestedEnumCspInmateTemporaryStatusKindWithAggregatesFilter } from './nested-enum-csp-inmate-temporary-status-kind-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspInmateTemporaryStatusKindFilter } from './nested-enum-csp-inmate-temporary-status-kind-filter.input';

@InputType()
export class EnumCspInmateTemporaryStatusKindWithAggregatesFilter {

    @Field(() => CspInmateTemporaryStatusKind, {nullable:true})
    equals?: keyof typeof CspInmateTemporaryStatusKind;

    @Field(() => [CspInmateTemporaryStatusKind], {nullable:true})
    in?: Array<keyof typeof CspInmateTemporaryStatusKind>;

    @Field(() => [CspInmateTemporaryStatusKind], {nullable:true})
    notIn?: Array<keyof typeof CspInmateTemporaryStatusKind>;

    @Field(() => NestedEnumCspInmateTemporaryStatusKindWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspInmateTemporaryStatusKindWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspInmateTemporaryStatusKindFilter, {nullable:true})
    _min?: NestedEnumCspInmateTemporaryStatusKindFilter;

    @Field(() => NestedEnumCspInmateTemporaryStatusKindFilter, {nullable:true})
    _max?: NestedEnumCspInmateTemporaryStatusKindFilter;
}
