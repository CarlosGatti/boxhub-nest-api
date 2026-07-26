import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditProfileCreateManyAuditRunInput } from './data-audit-profile-create-many-audit-run.input';
import { Type } from 'class-transformer';

@InputType()
export class DataAuditProfileCreateManyAuditRunInputEnvelope {

    @Field(() => [DataAuditProfileCreateManyAuditRunInput], {nullable:false})
    @Type(() => DataAuditProfileCreateManyAuditRunInput)
    data!: Array<DataAuditProfileCreateManyAuditRunInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
