import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityCreateWithoutSnapshotsInput } from './csp-operations-facility-create-without-snapshots.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateOrConnectWithoutSnapshotsInput } from './csp-operations-facility-create-or-connect-without-snapshots.input';
import { CspOperationsFacilityUpsertWithoutSnapshotsInput } from './csp-operations-facility-upsert-without-snapshots.input';
import { Prisma } from '@prisma/client';
import { CspOperationsFacilityWhereUniqueInput } from './csp-operations-facility-where-unique.input';
import { CspOperationsFacilityUpdateToOneWithWhereWithoutSnapshotsInput } from './csp-operations-facility-update-to-one-with-where-without-snapshots.input';

@InputType()
export class CspOperationsFacilityUpdateOneRequiredWithoutSnapshotsNestedInput {

    @Field(() => CspOperationsFacilityCreateWithoutSnapshotsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateWithoutSnapshotsInput)
    create?: CspOperationsFacilityCreateWithoutSnapshotsInput;

    @Field(() => CspOperationsFacilityCreateOrConnectWithoutSnapshotsInput, {nullable:true})
    @Type(() => CspOperationsFacilityCreateOrConnectWithoutSnapshotsInput)
    connectOrCreate?: CspOperationsFacilityCreateOrConnectWithoutSnapshotsInput;

    @Field(() => CspOperationsFacilityUpsertWithoutSnapshotsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpsertWithoutSnapshotsInput)
    upsert?: CspOperationsFacilityUpsertWithoutSnapshotsInput;

    @Field(() => CspOperationsFacilityWhereUniqueInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereUniqueInput)
    connect?: Prisma.AtLeast<CspOperationsFacilityWhereUniqueInput, 'id' | 'code' | 'scheduleUnitId'>;

    @Field(() => CspOperationsFacilityUpdateToOneWithWhereWithoutSnapshotsInput, {nullable:true})
    @Type(() => CspOperationsFacilityUpdateToOneWithWhereWithoutSnapshotsInput)
    update?: CspOperationsFacilityUpdateToOneWithWhereWithoutSnapshotsInput;
}
