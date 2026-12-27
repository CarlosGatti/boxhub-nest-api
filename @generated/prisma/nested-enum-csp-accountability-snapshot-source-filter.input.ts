import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotSource } from './csp-accountability-snapshot-source.enum';

@InputType()
export class NestedEnumCspAccountabilitySnapshotSourceFilter {

    @Field(() => CspAccountabilitySnapshotSource, {nullable:true})
    equals?: keyof typeof CspAccountabilitySnapshotSource;

    @Field(() => [CspAccountabilitySnapshotSource], {nullable:true})
    in?: Array<keyof typeof CspAccountabilitySnapshotSource>;

    @Field(() => [CspAccountabilitySnapshotSource], {nullable:true})
    notIn?: Array<keyof typeof CspAccountabilitySnapshotSource>;

    @Field(() => NestedEnumCspAccountabilitySnapshotSourceFilter, {nullable:true})
    not?: NestedEnumCspAccountabilitySnapshotSourceFilter;
}
