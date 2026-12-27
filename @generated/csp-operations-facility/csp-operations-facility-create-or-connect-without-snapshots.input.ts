import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutSnapshotsInput } from './csp-operations-facility-create-without-snapshots.input';

@InputType()
export class CspOperationsFacilityCreateOrConnectWithoutSnapshotsInput {

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:false})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    where!: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityCreateWithoutSnapshotsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutSnapshotsInput)
    create!: CspOperationsFacilityCreateWithoutSnapshotsInput;
}
