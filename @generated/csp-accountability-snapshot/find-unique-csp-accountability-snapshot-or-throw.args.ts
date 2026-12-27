import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspAccountabilitySnapshotWhereUniqueInput } from './csp-accountability-snapshot-where-unique.input';
import { Type } from 'class-transformer';

@ArgsType()
export class FindUniqueCspAccountabilitySnapshotOrThrowArgs {

    @Field(() => CspAccountabilitySnapshotWhereUniqueInput, {nullable:false})
    @Type(() => CspAccountabilitySnapshotWhereUniqueInput)
    where!: Prisma.AtLeast<CspAccountabilitySnapshotWhereUniqueInput, 'id'>;
}
