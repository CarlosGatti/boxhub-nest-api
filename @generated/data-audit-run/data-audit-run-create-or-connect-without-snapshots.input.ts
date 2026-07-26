import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditRunWhereUniqueInput } from './data-audit-run-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateWithoutSnapshotsInput } from './data-audit-run-create-without-snapshots.input';

@InputType()
export class DataAuditRunCreateOrConnectWithoutSnapshotsInput {

    @Field(() => DataAuditRunWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditRunWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditRunWhereUniqueInput, 'id'>;

    @Field(() => DataAuditRunCreateWithoutSnapshotsInput, {nullable:false})
    @Type(() => DataAuditRunCreateWithoutSnapshotsInput)
    create!: DataAuditRunCreateWithoutSnapshotsInput;
}
