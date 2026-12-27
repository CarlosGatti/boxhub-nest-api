import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotCreateInput } from './csp-accountability-snapshot-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspAccountabilitySnapshotArgs {

    @Field(() => CspAccountabilitySnapshotCreateInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotCreateInput)
    data!: CspAccountabilitySnapshotCreateInput;
}
