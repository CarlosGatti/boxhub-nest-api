import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotWhereInput } from './csp-accountability-snapshot-where.input';

@InputType()
export class CspAccountabilitySnapshotListRelationFilter {

    @Field(() => CspAccountabilitySnapshotWhereInput, {nullable:true})
    every?: CspAccountabilitySnapshotWhereInput;

    @Field(() => CspAccountabilitySnapshotWhereInput, {nullable:true})
    some?: CspAccountabilitySnapshotWhereInput;

    @Field(() => CspAccountabilitySnapshotWhereInput, {nullable:true})
    none?: CspAccountabilitySnapshotWhereInput;
}
