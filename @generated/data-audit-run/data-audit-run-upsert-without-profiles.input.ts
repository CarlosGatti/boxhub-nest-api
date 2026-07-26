import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunUpdateWithoutProfilesInput } from './data-audit-run-update-without-profiles.input';
import { Type } from 'class-transformer';
import { DataAuditRunCreateWithoutProfilesInput } from './data-audit-run-create-without-profiles.input';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';

@InputType()
export class DataAuditRunUpsertWithoutProfilesInput {

    @Field(() => DataAuditRunUpdateWithoutProfilesInput, {nullable:false})
    @Type(() => DataAuditRunUpdateWithoutProfilesInput)
    update!: DataAuditRunUpdateWithoutProfilesInput;

    @Field(() => DataAuditRunCreateWithoutProfilesInput, {nullable:false})
    @Type(() => DataAuditRunCreateWithoutProfilesInput)
    create!: DataAuditRunCreateWithoutProfilesInput;

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;
}
