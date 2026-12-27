import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotSource } from './csp-accountability-snapshot-source.enum';
import { NestedEnumCspAccountabilitySnapshotSourceWithAggregatesFilter } from './nested-enum-csp-accountability-snapshot-source-with-aggregates-filter.input';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumCspAccountabilitySnapshotSourceFilter } from './nested-enum-csp-accountability-snapshot-source-filter.input';

@InputType()
export class EnumCspAccountabilitySnapshotSourceWithAggregatesFilter {

    @Field(() => CspAccountabilitySnapshotSource, {nullable:true})
    equals?: keyof typeof CspAccountabilitySnapshotSource;

    @Field(() => [CspAccountabilitySnapshotSource], {nullable:true})
    in?: Array<keyof typeof CspAccountabilitySnapshotSource>;

    @Field(() => [CspAccountabilitySnapshotSource], {nullable:true})
    notIn?: Array<keyof typeof CspAccountabilitySnapshotSource>;

    @Field(() => NestedEnumCspAccountabilitySnapshotSourceWithAggregatesFilter, {nullable:true})
    not?: NestedEnumCspAccountabilitySnapshotSourceWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumCspAccountabilitySnapshotSourceFilter, {nullable:true})
    _min?: NestedEnumCspAccountabilitySnapshotSourceFilter;

    @Field(() => NestedEnumCspAccountabilitySnapshotSourceFilter, {nullable:true})
    _max?: NestedEnumCspAccountabilitySnapshotSourceFilter;
}
