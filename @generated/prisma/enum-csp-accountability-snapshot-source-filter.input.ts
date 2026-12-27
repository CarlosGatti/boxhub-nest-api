import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotSource } from './csp-accountability-snapshot-source.enum';
import { NestedEnumCspAccountabilitySnapshotSourceFilter } from './nested-enum-csp-accountability-snapshot-source-filter.input';

@InputType()
export class EnumCspAccountabilitySnapshotSourceFilter {

    @Field(() => CspAccountabilitySnapshotSource, {nullable:true})
    equals?: keyof typeof CspAccountabilitySnapshotSource;

    @Field(() => [CspAccountabilitySnapshotSource], {nullable:true})
    in?: Array<keyof typeof CspAccountabilitySnapshotSource>;

    @Field(() => [CspAccountabilitySnapshotSource], {nullable:true})
    notIn?: Array<keyof typeof CspAccountabilitySnapshotSource>;

    @Field(() => NestedEnumCspAccountabilitySnapshotSourceFilter, {nullable:true})
    not?: NestedEnumCspAccountabilitySnapshotSourceFilter;
}
