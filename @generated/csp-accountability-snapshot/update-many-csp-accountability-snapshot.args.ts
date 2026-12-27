import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotUpdateManyMutationInput } from './csp-accountability-snapshot-update-many-mutation.input';
import { Type } from 'class-transformer';
import { CspAccountabilitySnapshotWhereInput } from './csp-accountability-snapshot-where.input';

@ArgsType()
export class UpdateManyCspAccountabilitySnapshotArgs {

    @Field(() => CspAccountabilitySnapshotUpdateManyMutationInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotUpdateManyMutationInput)
    data!: CspAccountabilitySnapshotUpdateManyMutationInput;

    @Field(() => CspAccountabilitySnapshotWhereInput, {nullable:true})
    @Type(() => CspAccountabilitySnapshotWhereInput)
    where?: CspAccountabilitySnapshotWhereInput;
}
