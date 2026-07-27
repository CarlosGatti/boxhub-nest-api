import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditShareCreateManyAuditRunInput } from './data-audit-share-create-many-audit-run.input';
import { Type } from 'class-transformer';

@InputType()
export class DataAuditShareCreateManyAuditRunInputEnvelope {

    @Field(() => [DataAuditShareCreateManyAuditRunInput], {nullable:false})
    @Type(() => DataAuditShareCreateManyAuditRunInput)
    data!: Array<DataAuditShareCreateManyAuditRunInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
