import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotUpdateInput } from './csp-accountability-snapshot-update.input';
import { Type } from 'class-transformer';
import { Prisma } from '@prisma/client';
import { CspAccountabilitySnapshotWhereUniqueInput } from './csp-accountability-snapshot-where-unique.input';

@ArgsType()
export class UpdateOneCspAccountabilitySnapshotArgs {

    @Field(() => CspAccountabilitySnapshotUpdateInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotUpdateInput)
    data!: CspAccountabilitySnapshotUpdateInput;

    @Field(() => CspAccountabilitySnapshotWhereUniqueInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotWhereUniqueInput)
    where!: Prisma.AtLeast<CspAccountabilitySnapshotWhereUniqueInput, 'id'>;
}
