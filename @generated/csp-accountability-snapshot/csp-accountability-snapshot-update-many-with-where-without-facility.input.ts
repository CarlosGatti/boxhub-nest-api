import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotScalarWhereInput } from './csp-accountability-snapshot-scalar-where.input';
import { Type } from 'class-transformer';
import { CspAccountabilitySnapshotUpdateManyMutationInput } from './csp-accountability-snapshot-update-many-mutation.input';

@InputType()
export class CspAccountabilitySnapshotUpdateManyWithWhereWithoutFacilityInput {

    @Field(() => CspAccountabilitySnapshotScalarWhereInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotScalarWhereInput)
    where!: CspAccountabilitySnapshotScalarWhereInput;

    @Field(() => CspAccountabilitySnapshotUpdateManyMutationInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotUpdateManyMutationInput)
    data!: CspAccountabilitySnapshotUpdateManyMutationInput;
}
