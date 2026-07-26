import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingCreateManyAuditRunInput } from './data-audit-finding-create-many-audit-run.input';
import { Type } from 'class-transformer';

@InputType()
export class DataAuditFindingCreateManyAuditRunInputEnvelope {

    @Field(() => [DataAuditFindingCreateManyAuditRunInput], {nullable:false})
    @Type(() => DataAuditFindingCreateManyAuditRunInput)
    data!: Array<DataAuditFindingCreateManyAuditRunInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
