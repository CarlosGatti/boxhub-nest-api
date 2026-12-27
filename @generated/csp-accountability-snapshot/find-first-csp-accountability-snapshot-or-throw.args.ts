import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspAccountabilitySnapshotWhereInput } from './csp-accountability-snapshot-where.input';
import { Type } from 'class-transformer';
import { CspAccountabilitySnapshotOrderByWithRelationInput } from './csp-accountability-snapshot-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { CspAccountabilitySnapshotWhereUniqueInput } from './csp-accountability-snapshot-where-unique.input';
import { Int } from '@nestjs/graphql';
import { CspAccountabilitySnapshotScalarFieldEnum } from './csp-accountability-snapshot-scalar-field.enum';

@ArgsType()
export class FindFirstCspAccountabilitySnapshotOrThrowArgs {

    @Field(() => CspAccountabilitySnapshotWhereInput, {nullable:true})
    @Type(() => CspAccountabilitySnapshotWhereInput)
    where?: CspAccountabilitySnapshotWhereInput;

    @Field(() => [CspAccountabilitySnapshotOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<CspAccountabilitySnapshotOrderByWithRelationInput>;

    @Field(() => CspAccountabilitySnapshotWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<CspAccountabilitySnapshotWhereUniqueInput, 'id'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => [CspAccountabilitySnapshotScalarFieldEnum], {nullable:true})
    distinct?: Array<keyof typeof CspAccountabilitySnapshotScalarFieldEnum>;
}
