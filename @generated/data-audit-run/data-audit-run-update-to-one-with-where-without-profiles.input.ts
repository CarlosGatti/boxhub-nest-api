import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditRunWhereInput } from './data-audit-run-where.input';
import { Type } from 'class-transformer';
import { DataAuditRunUpdateWithoutProfilesInput } from './data-audit-run-update-without-profiles.input';

@InputType()
export class DataAuditRunUpdateToOneWithWhereWithoutProfilesInput {

    @Field(() => DataAuditRunWhereInput, {nullable:true})
    @Type(() => DataAuditRunWhereInput)
    where?: DataAuditRunWhereInput;

    @Field(() => DataAuditRunUpdateWithoutProfilesInput, {nullable:false})
    @Type(() => DataAuditRunUpdateWithoutProfilesInput)
    data!: DataAuditRunUpdateWithoutProfilesInput;
}
