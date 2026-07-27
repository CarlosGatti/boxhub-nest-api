import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { DataAuditRun } from '../data-audit-run/data-audit-run.model';

@ObjectType()
export class DataAuditShare {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => String, {nullable:false})
    token!: string;

    @Field(() => String, {nullable:false,defaultValue:'RE-Quest Data Quality Briefing'})
    title!: string;

    @Field(() => String, {nullable:true})
    recipientName!: string | null;

    @Field(() => String, {nullable:true})
    personalMessage!: string | null;

    @Field(() => String, {nullable:true,defaultValue:'Explore RE-Quest Academy'})
    inviteCtaLabel!: string | null;

    @Field(() => String, {nullable:true,defaultValue:'/register'})
    invitePath!: string | null;

    @Field(() => GraphQLJSON, {nullable:false})
    reportPayload!: any;

    @Field(() => Int, {nullable:true})
    createdByUserId!: number | null;

    @Field(() => Int, {nullable:false,defaultValue:0})
    viewCount!: number;

    @Field(() => Date, {nullable:true})
    lastViewedAt!: Date | null;

    @Field(() => Date, {nullable:true})
    expiresAt!: Date | null;

    @Field(() => Date, {nullable:true})
    revokedAt!: Date | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => DataAuditRun, {nullable:false})
    auditRun?: DataAuditRun;
}
