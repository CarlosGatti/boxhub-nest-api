import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotCreateManyInput } from './csp-accountability-snapshot-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspAccountabilitySnapshotArgs {

    @Field(() => [CspAccountabilitySnapshotCreateManyInput], {nullable:false})
    @Type(() => CspAccountabilitySnapshotCreateManyInput)
    data!: Array<CspAccountabilitySnapshotCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
