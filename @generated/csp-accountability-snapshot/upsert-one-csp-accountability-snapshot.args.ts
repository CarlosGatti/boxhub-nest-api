import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspAccountabilitySnapshotWhereUniqueInput } from './csp-accountability-snapshot-where-unique.input';
import { Type } from 'class-transformer';
import { CspAccountabilitySnapshotCreateInput } from './csp-accountability-snapshot-create.input';
import { CspAccountabilitySnapshotUpdateInput } from './csp-accountability-snapshot-update.input';

@ArgsType()
export class UpsertOneCspAccountabilitySnapshotArgs {

    @Field(() => CspAccountabilitySnapshotWhereUniqueInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotWhereUniqueInput)
    where!: Prisma.AtLeast<CspAccountabilitySnapshotWhereUniqueInput, 'id'>;

    @Field(() => CspAccountabilitySnapshotCreateInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotCreateInput)
    create!: CspAccountabilitySnapshotCreateInput;

    @Field(() => CspAccountabilitySnapshotUpdateInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotUpdateInput)
    update!: CspAccountabilitySnapshotUpdateInput;
}
