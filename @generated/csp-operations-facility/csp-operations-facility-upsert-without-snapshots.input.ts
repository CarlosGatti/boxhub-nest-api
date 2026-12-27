import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityUpdateWithoutSnapshotsInput } from './csp-operations-facility-update-without-snapshots.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityCreateWithoutSnapshotsInput } from './csp-operations-facility-create-without-snapshots.input';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';

@InputType()
export class CspOperationsFacilityUpsertWithoutSnapshotsInput {

    @Field(() => CspOperationsFacilityUpdateWithoutSnapshotsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutSnapshotsInput)
    update!: CspOperationsFacilityUpdateWithoutSnapshotsInput;

    @Field(() => CspOperationsFacilityCreateWithoutSnapshotsInput, {nullable:false})
    @Type(() => CspOperationsFacilityCreateWithoutSnapshotsInput)
    create!: CspOperationsFacilityCreateWithoutSnapshotsInput;

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;
}
