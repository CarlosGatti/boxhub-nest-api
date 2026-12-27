import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspOperationsFacilityWhereInput } from './csp-operations-facility-where.input';
import { Type } from 'class-transformer';
import { CspOperationsFacilityUpdateWithoutSnapshotsInput } from './csp-operations-facility-update-without-snapshots.input';

@InputType()
export class CspOperationsFacilityUpdateToOneWithWhereWithoutSnapshotsInput {

    @Field(() => CspOperationsFacilityWhereInput, {nullable:true})
    @Type(() => CspOperationsFacilityWhereInput)
    where?: CspOperationsFacilityWhereInput;

    @Field(() => CspOperationsFacilityUpdateWithoutSnapshotsInput, {nullable:false})
    @Type(() => CspOperationsFacilityUpdateWithoutSnapshotsInput)
    data!: CspOperationsFacilityUpdateWithoutSnapshotsInput;
}
