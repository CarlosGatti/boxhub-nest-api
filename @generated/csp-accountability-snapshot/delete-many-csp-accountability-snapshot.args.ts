import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotWhereInput } from './csp-accountability-snapshot-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspAccountabilitySnapshotArgs {

    @Field(() => CspAccountabilitySnapshotWhereInput, {nullable:true})
    @Type(() => CspAccountabilitySnapshotWhereInput)
    where?: CspAccountabilitySnapshotWhereInput;
}
