import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DataAuditFindingCreateManyProfileInput } from './data-audit-finding-create-many-profile.input';
import { Type } from 'class-transformer';

@InputType()
export class DataAuditFindingCreateManyProfileInputEnvelope {

    @Field(() => [DataAuditFindingCreateManyProfileInput], {nullable:false})
    @Type(() => DataAuditFindingCreateManyProfileInput)
    data!: Array<DataAuditFindingCreateManyProfileInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
